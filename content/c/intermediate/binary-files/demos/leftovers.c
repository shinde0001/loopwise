#include <stdio.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

void check_pin(void) {
    char secret[24] = "PIN of Ada: 4711";
    printf("Checked a PIN of %zu signs.\n", strlen(secret));
}

void save_ben(void) {
    struct customer c;
    strcpy(c.name, "Ben");
    c.balance = 75;
    FILE *out = fopen("ben.dat", "wb");
    if (out == NULL) {
        return;
    }
    fwrite(&c, sizeof c, 1, out);
    fclose(out);
}

int main(void) {
    check_pin();
    save_ben();

    unsigned char bytes[24];
    FILE *in = fopen("ben.dat", "rb");
    if (in == NULL) {
        return 1;
    }
    size_t n = fread(bytes, 1, sizeof bytes, in);
    fclose(in);
    printf("The name field in the file: ");
    for (size_t i = 0; i < n && i < 20; i++) {
        putchar(bytes[i] >= 32 && bytes[i] < 127 ? bytes[i] : '.');
    }
    printf("\n");
    return 0;
}
