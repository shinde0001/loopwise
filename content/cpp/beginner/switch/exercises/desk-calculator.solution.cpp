#include <iostream>

int main() {
    int left = 0;
    char sign = ' ';
    int right = 0;
    std::cin >> left >> sign >> right;

    switch (sign) {
        case '+':
            std::cout << left + right << "\n";
            break;
        case '-':
            std::cout << left - right << "\n";
            break;
        case '*':
            std::cout << left * right << "\n";
            break;
        case '/':
            if (right == 0) {
                std::cout << "Cannot divide by 0\n";
            } else {
                std::cout << left / right << "\n";
            }
            break;
        default:
            std::cout << "Unknown sign\n";
            break;
    }

    return 0;
}
