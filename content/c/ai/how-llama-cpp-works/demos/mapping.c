#include <fcntl.h>
#include <stdint.h>
#include <stdio.h>
#include <sys/mman.h>
#include <unistd.h>

int main(void) {
    int8_t weights[6] = {50, -30, 0, 20, 100, -127};
    FILE *out = fopen("tiny.model", "wb");
    if (out == NULL) {
        return 1;
    }
    fwrite("TINY", 1, 4, out);
    fwrite(weights, 1, 6, out);
    fclose(out);

    int file = open("tiny.model", O_RDONLY);
    if (file < 0) {
        return 1;
    }
    const char *map = mmap(NULL, 10, PROT_READ, MAP_PRIVATE, file, 0);
    close(file);
    if (map == MAP_FAILED) {
        return 1;
    }
    const int8_t *mapped = (const int8_t *)(map + 4);
    printf("kind: %.4s\n", map);
    printf("weights: %d %d %d ... %d\n", mapped[0], mapped[1], mapped[2], mapped[5]);
    munmap((void *)map, 10);
    return 0;
}
