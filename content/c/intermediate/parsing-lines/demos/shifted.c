#include <stdio.h>
#include <string.h>

int main(void) {
    char line[] = "Ben,,75";
    char *name = strtok(line, ",");
    char *city = strtok(NULL, ",");
    char *balance = strtok(NULL, ",");
    printf("name [%s]\n", name);
    printf("city [%s]\n", city);
    printf("balance [%s]\n", balance != NULL ? balance : "missing");
    return 0;
}
