#include <iostream>
#include <string>

int main() {
    std::cout << std::boolalpha;

    int nine = 9;
    int ten = 10;
    std::cout << (nine < ten) << "\n";

    std::string nineText = "9";
    std::string tenText = "10";
    std::cout << (nineText < tenText) << "\n";

    return 0;
}
