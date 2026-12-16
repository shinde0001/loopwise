#include <stdio.h>
#include <string.h>

/* Prints the receipt on any stream: the screen, a printer file or a test file. */
void print_receipt(FILE *out, int amount, int fee) {
    fprintf(out, "Paid %d, fee %d\n", amount, fee);
}

int main(void) {
    FILE *f = tmpfile();
    print_receipt(f, 100, 2);
    rewind(f);
    char line[80];
    fgets(line, sizeof line, f);
    fclose(f);
    printf("%s", strcmp(line, "Paid 100, fee 2\n") == 0 ? "receipt ok\n" : "receipt wrong\n");
    print_receipt(stdout, 100, 2);
    return 0;
}
