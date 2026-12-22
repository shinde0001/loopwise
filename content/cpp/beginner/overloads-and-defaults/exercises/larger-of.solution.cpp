#include <iostream>

double larger(double a, double b) {
    if (a > b) {
        return a;
    }
    return b;
}

double larger(double a, double b, double c) {
    return larger(larger(a, b), c);
}

int main() {
    int count = 0;
    std::cin >> count;
    double a = 0.0;
    double b = 0.0;
    std::cin >> a >> b;
    if (count == 2) {
        std::cout << "Largest: " << larger(a, b) << "\n";
    } else {
        double c = 0.0;
        std::cin >> c;
        std::cout << "Largest: " << larger(a, b, c) << "\n";
    }
    return 0;
}
