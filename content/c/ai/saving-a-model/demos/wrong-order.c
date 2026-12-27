#include <stdio.h>

struct model { float weights[2]; float bias; };

float predict(const struct model *m, float customers, float rain) {
    return m->weights[0] * customers + m->weights[1] * rain + m->bias;
}

int main(void) {
    struct model saved = {{2, -1}, 6};
    FILE *file = fopen("two.model", "w+");
    if (file == NULL) {
        return 1;
    }
    /* Written as customers, rain, bias ... */
    fprintf(file, "%.9g %.9g %.9g\n", saved.weights[0], saved.weights[1], saved.bias);
    rewind(file);

    /* ... and read as rain, customers, bias. */
    struct model loaded;
    if (fscanf(file, "%f %f %f", &loaded.weights[1], &loaded.weights[0], &loaded.bias) != 3) {
        fclose(file);
        return 1;
    }
    fclose(file);
    printf("saved:  %.0f boxes\n", predict(&saved, 1.5f, 1));
    printf("loaded: %.1f boxes\n", predict(&loaded, 1.5f, 1));
    return 0;
}
