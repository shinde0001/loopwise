#include <stdio.h>
#include <string.h>
#include <errno.h>
#include <unistd.h>
#include <pthread.h>
#include <arpa/inet.h>
#include <sys/socket.h>

#include <poll.h>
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

/* A server that serves one client at a time: it waits for client 0 to speak. */
static void *slow_bank(void *arg) {
    int door = *(int *)arg;
    for (int i = 0; i < 2; i++) {
        int line = accept(door, NULL, NULL);
        char buf[16] = {0};
        read(line, buf, sizeof buf - 1);
        write(line, "OK", 2);
        close(line);
    }
    return NULL;
}

int main(void) {
    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, slow_bank, &door);

    int first = knock(port);                  /* connects, but says nothing yet */
    int second = knock(port);
    write(second, "50", 2);

    struct pollfd answer = {second, POLLIN, 0};
    int ready = poll(&answer, 1, 200);         /* wait up to 200 milliseconds */
    printf("second client answered while the first was silent: %s\n", ready > 0 ? "yes" : "no");

    write(first, "30", 2);
    char reply[8] = {0};
    read(first, reply, sizeof reply - 1);
    ready = poll(&answer, 1, 2000);
    printf("second client answered after the first one spoke: %s\n", ready > 0 ? "yes" : "no");

    close(first);
    close(second);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
