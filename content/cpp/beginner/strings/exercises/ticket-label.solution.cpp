#include <iostream>
#include <string>

int main() {
    std::string first = "Lena";
    std::string last = "Berg";
    std::string label = last + ", " + first;

    std::cout << label << "\n";
    std::cout << "Length: " << label.size() << "\n";

    return 0;
}
