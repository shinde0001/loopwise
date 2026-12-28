#include <iostream>

unsigned seed = 1;

float random_number() {
    seed = seed * 1103515245u + 12345u;
    return static_cast<float>((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
}

// A "model" that only throws a coin. The label does not matter: it is right half of the time.
int right_answers(int questions) {
    int right = 0;
    for (int q = 0; q < questions; ++q) {
        right += random_number() > 0;
    }
    return right;
}

int main() {
    int best = 0;
    for (int model = 0; model < 200; ++model) {
        int right = right_answers(20);
        if (right > best) {
            best = right;
        }
    }
    std::cout << "best of 200 guessers: " << best << " of 20\n";
    std::cout << "the same guesser on new questions: " << right_answers(2000) << " of 2000\n";
    return 0;
}
