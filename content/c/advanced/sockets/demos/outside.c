#include <stdio.h>
#include <string.h>
#include <errno.h>
#include <arpa/inet.h>
#include <sys/socket.h>

int main(void) {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in far = {0};
    far.sin_family = AF_INET;
    far.sin_port = htons(80);
    inet_pton(AF_INET, "1.1.1.1", &far.sin_addr);
    if (connect(fd, (struct sockaddr *)&far, sizeof far) != 0) {
        printf("connect failed: %s\n", strerror(errno));
    }
    return 0;
}
