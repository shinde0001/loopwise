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


static int balance = 240;

/* Turns one request line into one reply line (without the newline). */
static void handle(const char *line, char *reply, size_t size) {
    int amount;
    if (strcmp(line, "BAL") == 0) {
        snprintf(reply, size, "OK %d", balance);
    } else if (strncmp(line, "DEBIT", 5) == 0) {
        if (sscanf(line, "DEBIT %d", &amount) != 1) {
            snprintf(reply, size, "ERR bad request");
        } else if (amount <= 0) {
            snprintf(reply, size, "ERR bad amount");
        } else if (amount > balance) {
            snprintf(reply, size, "ERR no money");
        } else {
            balance -= amount;
            snprintf(reply, size, "OK %d", balance);
        }
    } else {
        snprintf(reply, size, "ERR unknown command");
    }
}

/* Reads one line (without the newline), one byte at a time.
   Returns its length, or -1 if the line is closed. */
static int read_line(int fd, char *out, size_t size) {
    size_t n = 0;
    char c;
    while (read(fd, &c, 1) == 1) {
        if (c == '\n') {
            out[n] = '\0';
            return (int)n;
        }
        if (n + 1 < size) {
            out[n++] = c;
        }
    }
    return -1;
}

/* The bank: answers every request line with one reply line. */
static void *bank(void *arg) {
    int door = *(int *)arg;
    int line = accept(door, NULL, NULL);
    char request[64], reply[64];
    while (read_line(line, request, sizeof request) >= 0) {
        handle(request, reply, sizeof reply);
        size_t len = strlen(reply);
        reply[len] = '\n';
        write(line, reply, len + 1);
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

    char text[64], answer[64];
    while (fgets(text, sizeof text, stdin) != NULL) {
        text[strcspn(text, "\n")] = '\0';
        size_t len = strlen(text);
        text[len] = '\n';
        write(fd, text, len + 1);
        read_line(fd, answer, sizeof answer);
        printf("%s\n", answer);
    }
    close(fd);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
