#define _DEFAULT_SOURCE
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

/* The bank sends its answer in small pieces, with a short pause after each. */
static const char *answer;

static void *bank(void *arg) {
    int door = *(int *)arg;
    int line = accept(door, NULL, NULL);
    size_t len = strlen(answer);
    for (size_t sent = 0; sent < len; sent += 3) {
        size_t piece = len - sent < 3 ? len - sent : 3;
        send(line, answer + sent, piece, MSG_NOSIGNAL);
        usleep(3000);
    }
    close(line);
    return NULL;
}

/* Reads until the other side hangs up, or until the buffer is full.
   Returns how many bytes it stored in buf. */
static size_t read_all(int fd, char *buf, size_t size) {
    size_t total = 0;
    while (total < size) {
        ssize_t n = read(fd, buf + total, size - total);
        if (n <= 0) {
            break;
        }
        total += (size_t)n;
    }
    return total;
}

int main(void) {
    char text[64];
    if (fgets(text, sizeof text, stdin) == NULL) {
        return 1;
    }
    text[strcspn(text, "\n")] = '\0';
    answer = text;

    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, bank, &door);
    int fd = knock(port);

    char buf[64];
    size_t got = read_all(fd, buf, sizeof buf - 1);
    buf[got] = '\0';
    printf("bytes: %zu\ntext: %s\n", got, buf);

    close(fd);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
