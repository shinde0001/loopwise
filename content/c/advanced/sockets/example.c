#include <stdio.h>
#include <unistd.h>
#include <pthread.h>
#include <arpa/inet.h>
#include <sys/socket.h>

static int door;

static void *bank(void *arg) {
    (void)arg;
    int line = accept(door, NULL, NULL);
    char buf[32];
    ssize_t n = read(line, buf, sizeof buf - 1);
    buf[n] = '\0';
    printf("bank heard: %s\n", buf);
    write(line, "welcome", 7);
    close(line);
    return NULL;
}

int main(void) {
    door = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    bind(door, (struct sockaddr *)&addr, sizeof addr);
    listen(door, 5);
    socklen_t size = sizeof addr;
    getsockname(door, (struct sockaddr *)&addr, &size);
    printf("port is above 1023: %d\n", ntohs(addr.sin_port) > 1023);

    pthread_t server;
    pthread_create(&server, NULL, bank, NULL);

    int counter = socket(AF_INET, SOCK_STREAM, 0);
    connect(counter, (struct sockaddr *)&addr, sizeof addr);
    write(counter, "counter 4", 9);
    char reply[32];
    ssize_t n = read(counter, reply, sizeof reply - 1);
    reply[n] = '\0';
    printf("counter heard: %s\n", reply);
    close(counter);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
