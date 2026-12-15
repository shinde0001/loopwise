#include <stdio.h>

void show_bytes(const char *path) {
    FILE *in = fopen(path, "rb");
    if (in == NULL) {
        perror(path);
        return;
    }
    int c;
    int count = 0;
    printf("%s:", path);
    while ((c = fgetc(in)) != EOF) {
        printf(" %02x", c);
        count++;
    }
    printf("  (%d bytes)\n", count);
    fclose(in);
}

int main(void) {
    int balance = 240;

    FILE *text = fopen("balance.txt", "w");
    if (text == NULL) {
        return 1;
    }
    fprintf(text, "%d", balance);
    fclose(text);

    FILE *raw = fopen("balance.dat", "wb");
    if (raw == NULL) {
        return 1;
    }
    fwrite(&balance, sizeof balance, 1, raw);
    fclose(raw);

    show_bytes("balance.txt");
    show_bytes("balance.dat");
    return 0;
}
