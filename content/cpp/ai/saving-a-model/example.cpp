#include <fstream>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

const int version = 1;

struct Model {
    float mean;
    float spread;
    float weight;
    float bias;
};

float predict(const Model& m, float visitors) {
    float x = (visitors - m.mean) / m.spread;
    return m.weight * x + m.bias;
}

Model train(int epochs) {
    const std::vector<float> visitors = {100, 200, 300, 400};
    const std::vector<float> queue = {3, 5, 7, 9};
    Model m{250, 100, 0, 0};
    for (int e = 0; e < epochs; ++e) {
        float slope_w = 0;
        float slope_b = 0;
        for (std::size_t i = 0; i < visitors.size(); ++i) {
            float miss = predict(m, visitors[i]) - queue[i];
            slope_w += 2 * miss * (visitors[i] - m.mean) / m.spread / 4;
            slope_b += 2 * miss / 4;
        }
        m.weight -= 0.1f * slope_w;
        m.bias -= 0.1f * slope_b;
    }
    return m;
}

bool save(const std::string& name, const Model& m) {
    std::ofstream out(name);
    if (!out) {
        return false;
    }
    out << std::setprecision(9);
    out << "queue-model " << version << "\n";
    out << "inputs 1\n";
    out << "scaling " << m.mean << " " << m.spread << "\n";
    out << "line " << m.weight << " " << m.bias << "\n";
    out.close();
    return !out.fail();
}

std::string load(const std::string& name, Model& m) {
    std::ifstream in(name);
    if (!in) {
        return "the file cannot be opened";
    }
    std::string word;
    int file_version = 0;
    int inputs = 0;
    Model fresh{};
    if (!(in >> word >> file_version) || word != "queue-model") {
        return "this is not a model file";
    }
    if (file_version != version) {
        return "wrong version";
    }
    if (!(in >> word >> inputs) || word != "inputs" || inputs != 1) {
        return "wrong size";
    }
    if (!(in >> word >> fresh.mean >> fresh.spread) || word != "scaling") {
        return "numbers are missing";
    }
    if (!(in >> word >> fresh.weight >> fresh.bias) || word != "line") {
        return "numbers are missing";
    }
    m = fresh;
    return "";
}

void ask(const std::string& moment, const Model& m) {
    std::cout << moment << " 310 visitors: " << std::fixed << std::setprecision(6) << predict(m, 310) << " minutes\n";
}

int main() {
    Model m = train(20);
    ask("trained:  ", m);
    if (!save("queue.model", m)) {
        std::cout << "saving failed\n";
        return 1;
    }

    std::ifstream file("queue.model");
    std::string text;
    while (std::getline(file, text)) {
        std::cout << "| " << text << "\n";
    }

    m = Model{0, 1, 0, 0};
    ask("forgotten:", m);
    std::string problem = load("queue.model", m);
    if (!problem.empty()) {
        std::cout << "not loaded: " << problem << "\n";
        return 1;
    }
    ask("loaded:   ", m);
    return 0;
}
