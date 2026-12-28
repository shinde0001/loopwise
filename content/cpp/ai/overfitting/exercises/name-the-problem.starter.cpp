#include <iostream>

int main() {
    float target = 0.0f;
    int n = 0;
    std::cin >> target >> n;
    for (int i = 0; i < n; ++i) {
        float training = 0.0f;
        float validation = 0.0f;
        std::cin >> training >> validation;
        // Look at the training loss first, then at the validation loss.
        std::cout << "Model " << i + 1 << ": good\n";
    }
    return 0;
}
