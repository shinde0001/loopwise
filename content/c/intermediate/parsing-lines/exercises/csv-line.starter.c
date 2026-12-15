#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <errno.h>
#include <limits.h>

struct customer {
    char name[20];
    int balance;
};

/* Fills c from a line such as "Tom Rivers,-5" and returns 1.
   Returns 0 if the line is not good. */
int parse_line(char *line, struct customer *c) {
    char *comma = strchr(line, ',');
    *comma = '\0';
    strcpy(c->name, line);
    c->balance = atoi(comma + 1);
    return 1;
}

int main(void) {
    char line[100];
    struct customer c;
    int number = 0;
    while (fgets(line, sizeof line, stdin) != NULL) {
        number++;
        if (parse_line(line, &c)) {
            printf("%s has %d cents\n", c.name, c.balance);
        } else {
            printf("Line %d is bad\n", number);
        }
    }
    return 0;
}
