#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>

int main() {
    float weight = 1.98765432f;
    for (int digits : {2, 4, 6, 9}) {
        std::ostringstream out;
        out << std::setprecision(digits) << weight;
        std::string text = out.str();
        float back = std::stof(text);
        std::cout << digits << " digits: " << std::left << std::setw(11) << text << " "
                  << (back == weight ? "the same float" : "another float") << "\n";
    }
    return 0;
}
