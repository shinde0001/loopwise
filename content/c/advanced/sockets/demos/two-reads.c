#include <stdio.h>
#include <string.h>
#include <errno.h>
#include <unistd.h>
#include <pthread.h>
#include <arpa/inet.h>
#include <sys/socket.h>

/* Helpers: open a door on this computer, and knock on it. */
static int open_door(int *port) {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    socklen_t size = sizeof addr;
    if (bind(fd, (struct sockaddr *)&addr, sizeof addr) != 0 || listen(fd, 8) != 0 ||
        getsockname(fd, (struct sockaddr *)&addr, &size) != 0) {
        close(fd);
        return -1;
    }
    *port = ntohs(addr.sin_port);
    return fd;
}

static int knock(int port) {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_port = htons((unsigned short)port);
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    if (connect(fd, (struct sockaddr *)&addr, sizeof addr) != 0) {
        close(fd);
        return -1;
    }
    return fd;
}

static void *bank(void *arg) {
    int door = *(int *)arg;
    int line = accept(door, NULL, NULL);
    write(line, "0123456789", 10);
    close(line);
    return NULL;
}

int main(void) {
    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, bank, &door);
    int fd = knock(port);
    pthread_join(server, NULL);        /* wait until all ten bytes were sent */

    char buf[4];
    ssize_t n;
    while ((n = read(fd, buf, sizeof buf)) > 0) {
        printf("read gave %zd bytes: %.*s\n", n, (int)n, buf);
    }
    printf("read gave %zd: the bank hung up\n", n);
    close(fd);
    close(door);
    return 0;
}
