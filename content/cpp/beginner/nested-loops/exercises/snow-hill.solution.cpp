#include <iostream>

int main() {
    int height = 0;
    std::cin >> height;

    for (int row = 1; row <= height; row++) {
        for (int dot = 1; dot <= height - row; dot++) {
            std::cout << ".";
        }
        for (int star = 1; star <= 2 * row - 1; star++) {
            std::cout << "*";
        }
        std::cout << "\n";
    }
    return 0;
}
