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
    if (!(in >> word >> version) || word != "queue-model") {
        return "not a model";
    }
    if (version != 1) {
        return "wrong version";
    }
    if (!(in >> word >> inputs) || inputs != 1) {
        return "wrong size";
    }
    if (!(in >> word >> m.mean >> m.spread) || word != "scaling") {
        return "not complete";
    }
    if (!(in >> word >> m.weight >> m.bias) || word != "line") {
        return "not complete";
    }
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
