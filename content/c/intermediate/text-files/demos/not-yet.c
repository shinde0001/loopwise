#include <stdio.h>

int count_lines(const char *path) {
    char line[80];
    int count = 0;
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        return -1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        count++;
    }
    fclose(in);
    return count;
}

int main(void) {
    FILE *out = fopen("log.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fprintf(out, "Nora took 50\n");
    printf("Lines before fclose: %d\n", count_lines("log.txt"));
    fclose(out);
    printf("Lines after fclose: %d\n", count_lines("log.txt"));
    return 0;
}
