#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>

int main() {
    float weight = 0;
    std::cin >> weight;
    std::ostringstream out;
    out << std::setprecision(9) << weight;
    std::string text = out.str();
    float back = std::stof(text);
    std::cout << "saved as " << text << ", " << (back == weight ? "the same" : "changed") << "\n";
    return 0;
}
