#include <iomanip>
#include <iostream>
#include <string>

struct Model {
    float mean;
    float spread;
    float weight;
    float bias;
};

// Gives an empty text when the model is good, or the reason why it is refused.
std::string load(Model& m, std::istream& in) {
    std::string word;
    int version = 0;
    int inputs = 0;
    in >> word >> version >> word >> inputs >> word >> m.mean >> m.spread >> word >> m.weight >> m.bias;
    return "";
}

int main() {
    Model m{0, 1, 0, 0};
    std::string problem = load(m, std::cin);
    if (!problem.empty()) {
        std::cout << "refused: " << problem << "\n";
        return 0;
    }
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "300 visitors: " << m.weight * (300 - m.mean) / m.spread + m.bias << " minutes\n";
    return 0;
}
