#include <iostream>

int main() {
    int total = 347;
    int guests = 5;
    double wrong = total / guests;
    double exact = total;
    double right = exact / guests;
    std::cout << wrong << " and " << right << "\n";
    return 0;
}
