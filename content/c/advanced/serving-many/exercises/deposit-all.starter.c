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
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

/* One thread for one client: reads an amount, adds it to the total, answers OK. */
static void *serve(void *arg) {
    int line = *(int *)arg;
    char text[16] = {0};
    int amount = 0;
    if (read(line, text, sizeof text - 1) > 0) {
        sscanf(text, "%d", &amount);
    }
    /* Your part: add the amount to total. Several threads do this at the same time. */
    (void)amount;
    (void)lock;
    write(line, "OK", 2);
    close(line);
    return NULL;
}

struct crowd {
    int door;
    int n;
};

/* The bank's front desk: takes n clients, and gives each one a thread of its own. */
static void *accept_clients(void *arg) {
    struct crowd *crowd = arg;
    int lines[8];
    pthread_t workers[8];
    for (int i = 0; i < crowd->n; i++) {
        lines[i] = accept(crowd->door, NULL, NULL);
        pthread_create(&workers[i], NULL, serve, &lines[i]);
    }
    for (int i = 0; i < crowd->n; i++) {
        pthread_join(workers[i], NULL);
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
