#include <stdio.h>

int main(void) {
    float mean = 250, spread = 100, weight = 1.98765432f, bias = 6.01234567f;
    FILE *file = fopen("boxes.model", "w+");
    if (file == NULL) {
        return 1;
    }
    fprintf(file, "boxes-model 1\n");
    fprintf(file, "scaling %.9g %.9g\n", mean, spread);
    fprintf(file, "line %.9g %.9g\n", weight, bias);
    rewind(file);

    char text[80];
    while (fgets(text, sizeof text, file) != NULL) {
        printf("| %s", text);
    }
    rewind(file);

    int version;
    float m, s, w, b;
    if (fscanf(file, "boxes-model %d scaling %f %f line %f %f", &version, &m, &s, &w, &b) != 5) {
        printf("the file is not complete\n");
        fclose(file);
        return 1;
    }
    fclose(file);
    printf("before %.6f\n", weight * (310 - mean) / spread + bias);
    printf("after  %.6f\n", w * (310 - m) / s + b);
    return 0;
}
