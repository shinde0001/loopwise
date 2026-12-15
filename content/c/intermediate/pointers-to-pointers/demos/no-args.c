#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    printf("%d arguments\n", argc - 1);
    printf("The month has %zu letters\n", strlen(argv[1]));
    return 0;
}
