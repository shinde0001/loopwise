#include <iostream>
#include <string>

void show(int number) {
    std::cout << "Whole number: " << number << "\n";
}

void show(double number) {
    std::cout << "Decimal: " << number << "\n";
}

void show(const std::string& text) {
    std::cout << "Text: " << text << "\n";
}

void print_line(int width = 12, char sign = '-') {
    for (int i = 0; i < width; i++) {
        std::cout << sign;
    }
    std::cout << "\n";
}

int main() {
    print_line();
    show("Summit");
    show(24);
    show(41.5);
    print_line(6);
    print_line(6, '=');
    return 0;
}
