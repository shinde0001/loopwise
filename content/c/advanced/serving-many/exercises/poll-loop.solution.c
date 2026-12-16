#include <stdio.h>
#include <string.h>
#include <errno.h>
#include <unistd.h>
#include <pthread.h>
#include <arpa/inet.h>
#include <sys/socket.h>

#include <poll.h>
#include <sys/time.h>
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


static int total = 0;

struct crowd {
    int door;
    int n;
};

/* The bank's front desk: one thread serves all clients. */
static void *accept_clients(void *arg) {
    struct crowd *crowd = arg;
    struct pollfd fds[8];
    for (int i = 0; i < crowd->n; i++) {
        fds[i].fd = accept(crowd->door, NULL, NULL);
        fds[i].events = POLLIN;
        fds[i].revents = 0;
    }
    int open_lines = crowd->n;
    for (int round = 0; open_lines > 0 && round < 100; round++) {
        if (poll(fds, (nfds_t)crowd->n, 1000) <= 0) {
            break;                              /* nobody said anything for a second */
        }
        for (int i = 0; i < crowd->n; i++) {
            if (fds[i].fd < 0 || !(fds[i].revents & POLLIN)) {
                continue;
            }
            char text[16] = {0};
            ssize_t got = read(fds[i].fd, text, sizeof text - 1);
            if (got > 0) {
                int amount = 0;
                sscanf(text, "%d", &amount);
                total += amount;
                write(fds[i].fd, "OK", 2);
            } else {
                close(fds[i].fd);
                fds[i].fd = -1;
                open_lines--;
            }
        }
    }
    return NULL;
}

int main(void) {
    int n;
    int amounts[8];
    if (scanf("%d", &n) != 1 || n < 1 || n > 8) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &amounts[i]) != 1) {
            return 1;
        }
    }
    int port;
    int door = open_door(&port);
    int counter[8];
    for (int i = 0; i < n; i++) {
        counter[i] = knock(port);
        struct timeval patience = {1, 0};          /* a read gives up after one second */
        setsockopt(counter[i], SOL_SOCKET, SO_RCVTIMEO, &patience, sizeof patience);
    }

    struct crowd crowd = {door, n};
    pthread_t acceptor;
    pthread_create(&acceptor, NULL, accept_clients, &crowd);

    for (int i = 0; i < n; i++) {
        char text[16];
        int len = snprintf(text, sizeof text, "%d", amounts[i]);
        write(counter[i], text, (size_t)len);
    }
    for (int i = 0; i < n; i++) {
        char reply[8] = {0};
        read(counter[i], reply, sizeof reply - 1);
        close(counter[i]);
    }
    pthread_join(acceptor, NULL);
    printf("Total: %d\n", total);
    close(door);
    return 0;
}
