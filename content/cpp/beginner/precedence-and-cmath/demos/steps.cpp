#include <iostream>

int main() {
    int guests = 4;
    int wrong = 900 + 150 * guests;
    int each = 900 + 150;
    int right = each * guests;
    std::cout << wrong << " and " << right << "\n";
    return 0;
}
