#include <stdio.h>
#include <unistd.h>

int main(void) {
    int ends[2];
    pipe(ends);
    write(ends[1], "0123456789", 10);
    close(ends[1]);

    char buf[4];
    ssize_t n;
    while ((n = read(ends[0], buf, sizeof buf)) > 0) {
        printf("read gave %zd bytes: %.*s\n", n, (int)n, buf);
    }
    printf("read gave %zd: the end\n", n);
    return 0;
}
