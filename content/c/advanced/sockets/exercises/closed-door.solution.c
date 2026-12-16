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

/* The bank: answers one counter with "ok". */
static void *bank(void *arg) {
    int door = *(int *)arg;
    int line = accept(door, NULL, NULL);
    char buf[16];
    read(line, buf, sizeof buf);
    write(line, "ok", 2);
    close(line);
    return NULL;
}

/* Opens a connection to this port on this computer.
   Returns the new socket, or -1 after printing "connect failed: " and the reason. */
static int connect_to(int port) {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_port = htons((unsigned short)port);
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    if (connect(fd, (struct sockaddr *)&addr, sizeof addr) != 0) {
        printf("connect failed: %s\n", strerror(errno));
        close(fd);
        return -1;
    }
    return fd;
}

int main(void) {
    int tries;
    if (scanf("%d", &tries) != 1) {
        return 1;
    }
    int port;
    int door = open_door(&port);
    int closed_port;
    close(open_door(&closed_port));        /* a port where nobody listens */

    for (int i = 0; i < tries; i++) {
        connect_to(closed_port);
    }

    pthread_t server;
    pthread_create(&server, NULL, bank, &door);
    int fd = connect_to(port);
    if (fd < 0) {
        printf("could not reach the bank\n");
        return 0;
    }
    write(fd, "hi", 2);
    char reply[16] = {0};
    read(fd, reply, sizeof reply - 1);
    printf("reply: %s\n", reply);
    close(fd);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
