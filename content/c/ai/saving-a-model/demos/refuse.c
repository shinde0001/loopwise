#include <stdio.h>

/* Gives NULL when the text is a model that this program can use. */
const char *problem_in(const char *text) {
    int version, inputs, used = 0;
    float weight, bias;
    if (sscanf(text, "boxes-model %d%n", &version, &used) != 1) {
        return "this is not a model file";
    }
    if (version != 1) {
        return "wrong version";
    }
    text += used;
    if (sscanf(text, " inputs %d%n", &inputs, &used) != 1 || inputs != 1) {
        return "wrong size";
    }
    text += used;
    if (sscanf(text, " weight %f bias %f", &weight, &bias) != 2) {
        return "numbers are missing";
    }
    return NULL;
}

int main(void) {
    const char *files[] = {
        "boxes-model 1 inputs 1 weight 2 bias 6",
        "boxes-model 2 inputs 1 weight 2 bias 6",
        "boxes-model 1 inputs 25 weight 2 bias 6",
        "boxes-model 1 inputs 1 weight 2",
        "Dear Mira, the model is attached.",
    };
    for (int i = 0; i < 5; i++) {
        const char *problem = problem_in(files[i]);
        printf("file %d: %s\n", i + 1, problem == NULL ? "good" : problem);
    }
    return 0;
}
