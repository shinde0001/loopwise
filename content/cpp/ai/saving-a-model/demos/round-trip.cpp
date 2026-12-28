#include <iomanip>
#include <iostream>
#include <sstream>

int main() {
    float weight = 1.98765432f;
    float bias = 6.01234567f;

    std::stringstream file;
    file << std::setprecision(9) << weight << " " << bias << "\n";

    float w = 0;
    float b = 0;
    file >> w >> b;
    std::cout << "2 numbers: " << std::setprecision(9) << w << " " << b << "\n";
    std::cout << "the same bits: " << (w == weight && b == bias) << "\n";
    return 0;
}
