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

static void *one_thread(void *arg) {
    int door = *(int *)arg;
    struct pollfd fds[3];
    for (int i = 0; i < 3; i++) {
        fds[i].fd = accept(door, NULL, NULL);
        fds[i].events = POLLIN;
        fds[i].revents = 0;
    }
    int total = 0;
    int open_lines = 3;
    while (open_lines > 0) {
        poll(fds, 3, -1);                      /* sleep until some line has something */
        for (int i = 0; i < 3; i++) {
            if (fds[i].fd < 0 || !(fds[i].revents & POLLIN)) {
                continue;
            }
            char text[16] = {0};
            ssize_t got = read(fds[i].fd, text, sizeof text - 1);
            if (got > 0) {
                int amount = 0;
                sscanf(text, "%d", &amount);
                total += amount;
            } else {
                close(fds[i].fd);
                fds[i].fd = -1;                /* poll ignores negative numbers */
                open_lines--;
            }
        }
    }
    printf("one thread served 3 clients, total %d\n", total);
    return NULL;
}

int main(void) {
    int port;
    int door = open_door(&port);
    int counter[3];
    for (int i = 0; i < 3; i++) {
        counter[i] = knock(port);
    }
    pthread_t server;
    pthread_create(&server, NULL, one_thread, &door);

    const char *amounts[3] = {"50", "30", "10"};
    for (int i = 2; i >= 0; i--) {             /* the last client speaks first */
        write(counter[i], amounts[i], 2);
        close(counter[i]);
    }
    pthread_join(server, NULL);
    close(door);
    return 0;
}
