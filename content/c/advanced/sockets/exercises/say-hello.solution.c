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

/* The bank: waits for one counter, reads its name and answers "Hello, NAME!" */
static void *bank(void *arg) {
    int door = *(int *)arg;
    int line = accept(door, NULL, NULL);
    char name[32] = {0};
    read(line, name, sizeof name - 1);
    char reply[64];
    snprintf(reply, sizeof reply, "Hello, %s!", name);
    write(line, reply, strlen(reply));
    close(line);
    return NULL;
}

int main(void) {
    char name[32];
    if (scanf("%31s", name) != 1) {
        return 1;
    }
    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, bank, &door);

    int fd = knock(port);
    write(fd, name, strlen(name));
    char reply[64] = {0};
    read(fd, reply, sizeof reply - 1);
    printf("%s\n", reply);

    close(fd);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
