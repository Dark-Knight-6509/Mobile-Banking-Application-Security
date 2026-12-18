package com.android.insecurebankv2;

import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;

import java.nio.ByteBuffer;
import java.security.GeneralSecurityException;
import java.security.KeyStore;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

/*
 * Hardened cryptography for InsecureBankv2.
 *
 * Fixes applied (see Findings Register):
 *   F-01 (CWE-321 hardcoded key)      -> key is generated in, and never leaves, the
 *                                        AndroidKeyStore (hardware-backed where available).
 *                                        There is no key material in source.
 *   F-02 (CWE-329 static all-zero IV) -> a fresh 12-byte IV is drawn by the provider for
 *                                        every encryption and stored alongside the ciphertext.
 *   F-03 (CWE-327 CBC without integrity)
 *                                     -> AES-256-GCM (AEAD) provides confidentiality AND
 *                                        tamper detection; bit-flipping / padding-oracle
 *                                        attacks against the old CBC mode no longer apply.
 *
 * Public method names (aesEncryptedString / aesDeccryptedString) are unchanged so this is a
 * drop-in replacement for the vulnerable CryptoClass.
 *
 * Wire format of the Base64 string: [ 1 byte IV length | IV | GCM ciphertext+tag ].
 */
public class CryptoClass {

    private static final String KEYSTORE = "AndroidKeyStore";
    private static final String KEY_ALIAS = "insecurebankv2_data_key";
    private static final String TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int GCM_TAG_BITS = 128;

    /*
     * Returns the app's data-encryption key, creating a 256-bit AES key inside the
     * AndroidKeyStore on first use. The raw key bytes are never exposed to the app process.
     */
    private SecretKey getOrCreateKey() throws GeneralSecurityException, java.io.IOException {
        KeyStore ks = KeyStore.getInstance(KEYSTORE);
        ks.load(null);
        if (ks.containsAlias(KEY_ALIAS)) {
            return ((KeyStore.SecretKeyEntry) ks.getEntry(KEY_ALIAS, null)).getSecretKey();
        }
        KeyGenerator kg = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, KEYSTORE);
        kg.init(new KeyGenParameterSpec.Builder(
                KEY_ALIAS,
                KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256)
                .setRandomizedEncryptionRequired(true) // forces a unique IV per operation
                .build());
        return kg.generateKey();
    }

    /*
     * Encrypts plaintext with AES-256-GCM and a per-message random IV. Returns a Base64 string
     * containing the IV and the authenticated ciphertext.
     */
    public String aesEncryptedString(String theString) throws GeneralSecurityException, java.io.IOException {
        Cipher cipher = Cipher.getInstance(TRANSFORMATION);
        cipher.init(Cipher.ENCRYPT_MODE, getOrCreateKey());
        byte[] iv = cipher.getIV();
        byte[] ct = cipher.doFinal(theString.getBytes("UTF-8"));

        ByteBuffer buf = ByteBuffer.allocate(1 + iv.length + ct.length);
        buf.put((byte) iv.length);
        buf.put(iv);
        buf.put(ct);
        return Base64.encodeToString(buf.array(), Base64.NO_WRAP);
    }

    /*
     * Reverses aesEncryptedString. GCM verifies the authentication tag; any tampering raises
     * an AEADBadTagException instead of returning forged plaintext.
     */
    public String aesDeccryptedString(String theString) throws GeneralSecurityException, java.io.IOException {
        byte[] blob = Base64.decode(theString, Base64.NO_WRAP);
        ByteBuffer buf = ByteBuffer.wrap(blob);
        int ivLen = buf.get() & 0xFF;
        byte[] iv = new byte[ivLen];
        buf.get(iv);
        byte[] ct = new byte[buf.remaining()];
        buf.get(ct);

        Cipher cipher = Cipher.getInstance(TRANSFORMATION);
        cipher.init(Cipher.DECRYPT_MODE, getOrCreateKey(), new GCMParameterSpec(GCM_TAG_BITS, iv));
        return new String(cipher.doFinal(ct), "UTF-8");
    }
}
