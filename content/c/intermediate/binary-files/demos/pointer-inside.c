#include <stdio.h>

struct customer {
    char *name;
    int balance;
};

int main(void) {
    struct customer c = {"Nora", 240};
    FILE *out = fopen("customer.dat", "wb");
    if (out == NULL) {
        return 1;
    }
    fwrite(&c, sizeof c, 1, out);
    fclose(out);

    unsigned char bytes[64] = {0};
    FILE *in = fopen("customer.dat", "rb");
    if (in == NULL) {
        return 1;
    }
    size_t n = fread(bytes, 1, sizeof bytes, in);
    fclose(in);
    int found = 0;
    for (size_t i = 0; i + 4 <= n; i++) {
        if (bytes[i] == 'N' && bytes[i + 1] == 'o' && bytes[i + 2] == 'r' && bytes[i + 3] == 'a') {
            found = 1;
        }
    }
    printf("The file has %zu bytes.\n", n);
    printf("Does it contain the letters Nora? %s\n", found ? "yes" : "no");
    return 0;
}
