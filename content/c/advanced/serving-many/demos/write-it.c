#include <stdio.h>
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

static int balance = 240;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *serve(void *arg) {
    int line = *(int *)arg;
    char text[16] = {0};
    int amount = 0;
    read(line, text, sizeof text - 1);
    sscanf(text, "%d", &amount);
    pthread_mutex_lock(&lock);
    balance -= amount;
    pthread_mutex_unlock(&lock);
    write(line, "OK", 2);
    close(line);
    return NULL;
}

int main(void) {
    int port;
    int door = open_door(&port);
    int counter[3];
    for (int i = 0; i < 3; i++) {
        counter[i] = knock(port);
    }

    int lines[3];
    pthread_t workers[3];
    for (int i = 0; i < 3; i++) {
        lines[i] = accept(door, NULL, NULL);
        pthread_create(&workers[i], NULL, serve, &lines[i]);
    }

    const char *amounts[3] = {"50", "30", "20"};
    for (int i = 0; i < 3; i++) {
        write(counter[i], amounts[i], 2);
    }
    for (int i = 0; i < 3; i++) {
        char reply[8] = {0};
        read(counter[i], reply, sizeof reply - 1);
        close(counter[i]);
        pthread_join(workers[i], NULL);
    }
    printf("balance: %d\n", balance);
    close(door);
    return 0;
}
