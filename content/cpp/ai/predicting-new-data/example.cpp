#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

struct Model {
    float mean;
    float spread;
    float weight;
    float bias;
    int low;
    int high;
};

const std::string model_text = "queue-model 1\ninputs 1\nscaling 250 100\nline 2 6\nseen 100 400\n";

bool load(const std::string& text, Model& m) {
    std::istringstream in(text);
    std::string word;
    int version = 0;
    int inputs = 0;
    Model fresh{};
    if (!(in >> word >> version) || word != "queue-model" || version != 1) {
        return false;
    }
    if (!(in >> word >> inputs) || inputs != 1) {
        return false;
    }
    if (!(in >> word >> fresh.mean >> fresh.spread) || word != "scaling") {
        return false;
    }
    if (!(in >> word >> fresh.weight >> fresh.bias) || word != "line") {
        return false;
    }
    if (!(in >> word >> fresh.low >> fresh.high) || word != "seen") {
        return false;
    }
    m = fresh;
    return true;
}

float predict(const Model& m, int visitors) {
    float x = (static_cast<float>(visitors) - m.mean) / m.spread;
    return m.weight * x + m.bias;
}

std::string answer(const Model& m, const std::string& request, int margin) {
    std::istringstream in(request);
    int visitors = 0;
    std::string rest;
    if (!(in >> visitors) || (in >> rest)) {
        return "not a number: refused";
    }
    if (visitors < 0 || visitors > 2000) {
        return "not possible: refused";
    }
    if (visitors < m.low - margin || visitors > m.high + margin) {
        return "no day like this was seen: a person looks at it";
    }
    std::ostringstream out;
    out << std::fixed << std::setprecision(1) << predict(m, visitors) << " minutes";
    return out.str();
}

int main() {
    Model m{};
    if (!load(model_text, m)) {
        std::cout << "the model file is refused\n";
        return 1;
    }
    const std::vector<std::string> requests = {"310", "150", "410", "520", "-40", "abc", "31o"};
    for (const std::string& request : requests) {
        std::cout << std::setw(4) << request << " visitors -> " << answer(m, request, 50) << "\n";
    }
    return 0;
}
