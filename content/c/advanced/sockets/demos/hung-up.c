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
    close(line);                       /* hangs up at once */
    return NULL;
}

int main(void) {
    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, bank, &door);
    int fd = knock(port);
    pthread_join(server, NULL);

    for (int i = 1; i <= 2; i++) {
        ssize_t n = send(fd, "hello", 5, MSG_NOSIGNAL);
        printf("send %d gave %zd %s\n", i, n, n < 0 ? strerror(errno) : "");
    }
    close(fd);
    close(door);
    return 0;
}
