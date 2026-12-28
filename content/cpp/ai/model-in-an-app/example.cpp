#include <fstream>
#include <iomanip>
#include <iostream>
#include <optional>
#include <string>
#include <vector>

struct Model {
    int version;
    float mean;
    float spread;
    float weight;
    float bias;
    float lowest;
    float highest;
};

enum class Decision { OneGate, SecondGate, Person };

std::optional<Model> load(const std::string& name) {
    std::ifstream in(name);
    std::string word;
    Model m{};
    in >> word >> m.version >> word >> m.mean >> m.spread >> word >> m.weight >> m.bias
       >> word >> m.lowest >> m.highest;
    if (!in || m.version != 1 || m.spread <= 0) {
        return std::nullopt;
    }
    return m;
}

std::optional<float> prepare(const Model& m, const std::string& text) {
    std::size_t used = 0;
    float visitors = 0;
    try {
        visitors = std::stof(text, &used);
    } catch (const std::exception&) {
        return std::nullopt;
    }
    if (used != text.size() || !(visitors >= m.lowest && visitors <= m.highest)) {
        return std::nullopt;
    }
    return (visitors - m.mean) / m.spread;
}

float predict(const Model& m, float x) {
    return m.weight * x + m.bias;
}

Decision decide(float minutes) {
    if (minutes < 0 || minutes > 20) {
        return Decision::Person;
    }
    return minutes >= 8 ? Decision::SecondGate : Decision::OneGate;
}

void handle(const Model& m, const std::string& text, std::ostream& log) {
    std::optional<float> x = prepare(m, text);
    if (!x) {
        std::cout << "Rafael decides.\n";
        log << "model " << m.version << ", input \"" << text << "\", refused\n";
        return;
    }
    float minutes = predict(m, *x);
    Decision d = decide(minutes);
    if (d == Decision::Person) {
        std::cout << "Rafael decides.\n";
    } else {
        std::cout << "Queue about " << minutes << " minutes. "
                  << (d == Decision::SecondGate ? "Open the second gate.\n" : "One gate is enough.\n");
    }
    log << "model " << m.version << ", input \"" << text << "\", p " << minutes << ", "
        << (d == Decision::SecondGate ? "second gate" : d == Decision::OneGate ? "one gate" : "person") << "\n";
}

int main() {
    std::cout << std::fixed << std::setprecision(1);
    {
        std::ofstream file("queue.model");
        file << "queue-model 1\nscaling 250 100\nline 2 6\nrange 100 400\n";
    }
    std::optional<Model> m = load("queue.model");
    if (!m) {
        std::cout << "No model today. Rafael decides.\n";
        return 1;
    }
    {
        std::ofstream log("app.log");
        log << std::fixed << std::setprecision(1);
        const std::vector<std::string> requests = {"300", "400", "3OO", "4000"};
        for (const std::string& text : requests) {
            handle(*m, text, log);
        }
    }
    std::cout << "--- the log ---\n";
    std::ifstream in("app.log");
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << "\n";
    }
    return 0;
}
