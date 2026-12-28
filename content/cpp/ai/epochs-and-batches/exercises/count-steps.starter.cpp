#include <iostream>

int main() {
    int examples = 0;
    int batch = 0;
    int epochs = 0;
    std::cin >> examples >> batch >> epochs;
    if (batch < 1) {
        return 1;
    }
    int per_epoch = examples / batch;  // What happens to the examples that are left?
    std::cout << "steps in one epoch " << per_epoch << "\n";
    std::cout << "steps in all " << per_epoch * epochs << "\n";
    return 0;
}
