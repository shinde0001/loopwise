#include <stdio.h>
#include <errno.h>
#include <string.h>

int main(void) {
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        int code = errno;
        perror("customers.txt");
        printf("errno was %d\n", code);
        printf("strerror says: %s\n", strerror(code));
        return 1;
    }
    fclose(in);
    return 0;
}
