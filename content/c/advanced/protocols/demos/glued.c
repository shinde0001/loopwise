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
    char request[64] = {0};
    read(line, request, sizeof request - 1);   /* assumes: one read = one request */
    request[strcspn(request, "\n")] = '\0';
    if (strcmp(request, "BAL") == 0) {
        write(line, "OK 240\n", 7);
    } else {
        write(line, "ERR bad request\n", 16);
    }
    close(line);
    return NULL;
}

int main(void) {
    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, bank, &door);
    int fd = knock(port);
    write(fd, "BAL\nBAL\n", 8);                 /* two requests in one write */

    char answers[64] = {0};
    size_t total = 0;
    ssize_t n;
    while ((n = read(fd, answers + total, sizeof answers - 1 - total)) > 0) {
        total += (size_t)n;
    }
    int lines = 0;
    for (size_t i = 0; i < total; i++) {
        if (answers[i] == '\n') {
            lines++;
        }
    }
    printf("sent 2 requests, got %d answer\n", lines);
    close(fd);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
