#include <stdio.h>
#include <string.h>

int main(void) {
    char name[20] = "";
    char line[40] = "";

    scanf("%19s", name);
    snprintf(line, sizeof line, "Dear %s,", name);
    printf("%s\n", line);
    printf("%zu signs\n", strlen(line));
    return 0;
}
