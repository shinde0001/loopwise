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


static int balance = 240;

struct reader {
    int fd;
    char buf[128];     /* bytes that were read but not used yet */
    int len;           /* how many bytes of buf are in use */
};

/* Turns one request line into one reply line (without the newline). */
static void handle(const char *line, char *reply, size_t size) {
    int amount;
    if (strcmp(line, "BAL") == 0) {
        snprintf(reply, size, "OK %d", balance);
    } else if (sscanf(line, "DEBIT %d", &amount) == 1 && amount > 0 && amount <= balance) {
        balance -= amount;
        snprintf(reply, size, "OK %d", balance);
    } else {
        snprintf(reply, size, "ERR bad request");
    }
}

/* Gives the next request line (without the newline) in out.
   Returns its length, or -1 when the line is closed and nothing is left.
   A line may arrive in pieces, and one read may bring several lines. */
static int read_line(struct reader *r, char *out, size_t size) {
    for (;;) {
        char *end = memchr(r->buf, '\n', (size_t)r->len);
        if (end != NULL) {
            int used = (int)(end - r->buf) + 1;
            size_t n = (size_t)(used - 1);
            if (n >= size) {
                n = size - 1;
            }
            memcpy(out, r->buf, n);
            out[n] = '\0';
            memmove(r->buf, r->buf + used, (size_t)(r->len - used));
            r->len -= used;
            return (int)n;
        }
        if (r->len == (int)sizeof r->buf) {
            return -1;
        }
        ssize_t got = read(r->fd, r->buf + r->len, sizeof r->buf - (size_t)r->len);
        if (got <= 0) {
            return -1;
        }
        r->len += (int)got;
    }
}

static void *bank(void *arg) {
    int door = *(int *)arg;
    struct reader r = {accept(door, NULL, NULL), {0}, 0};
    char request[64], reply[64];
    while (read_line(&r, request, sizeof request) >= 0) {
        handle(request, reply, sizeof reply);
        size_t len = strlen(reply);
        reply[len] = '\n';
        write(r.fd, reply, len + 1);
    }
    close(r.fd);
    return NULL;
}

int main(void) {
    int mode;
    char text[256] = {0};
    if (scanf("%d", &mode) != 1) {
        return 1;
    }
    size_t len = fread(text, 1, sizeof text - 2, stdin);
    text[len] = '\0';
    if (len > 0 && text[len - 1] != '\n') {
        text[len++] = '\n';
    }
    char *start = text + strspn(text, "\n");    /* skip the end of the first line */
    len = strlen(start);

    int port;
    int door = open_door(&port);
    pthread_t server;
    pthread_create(&server, NULL, bank, &door);
    int fd = knock(port);

    if (mode == 0) {                              /* small pieces, with pauses */
        for (size_t at = 0; at < len; at += 5) {
            size_t piece = len - at < 5 ? len - at : 5;
            write(fd, start + at, piece);
            usleep(3000);
        }
    } else {                                      /* everything in one write */
        write(fd, start, len);
    }
    shutdown(fd, SHUT_WR);                        /* "I have nothing more to say" */

    char answers[256] = {0};
    size_t total = 0;
    ssize_t n;
    while ((n = read(fd, answers + total, sizeof answers - 1 - total)) > 0) {
        total += (size_t)n;
    }
    printf("%s", answers);
    close(fd);
    pthread_join(server, NULL);
    close(door);
    return 0;
}
