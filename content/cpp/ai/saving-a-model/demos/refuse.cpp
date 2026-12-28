#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// Gives an empty text when the text is a model that this program can use.
std::string problem_in(const std::string& text) {
    std::istringstream in(text);
    std::string word;
    int version = 0;
    int inputs = 0;
    float weight = 0;
    float bias = 0;
    if (!(in >> word >> version) || word != "queue-model") {
        return "this is not a model file";
    }
    if (version != 1) {
        return "wrong version";
    }
    if (!(in >> word >> inputs) || inputs != 1) {
        return "wrong size";
    }
    if (!(in >> word >> weight >> word >> bias)) {
        return "numbers are missing";
    }
    return "";
}

int main() {
    const std::vector<std::string> files = {
        "queue-model 1 inputs 1 weight 2 bias 6",
        "queue-model 2 inputs 1 weight 2 bias 6",
        "queue-model 1 inputs 25 weight 2 bias 6",
        "queue-model 1 inputs 1 weight 2",
        "Dear Edda, the model is attached.",
    };
    for (std::size_t i = 0; i < files.size(); ++i) {
        std::string problem = problem_in(files[i]);
        std::cout << "file " << i + 1 << ": " << (problem.empty() ? "good" : problem) << "\n";
    }
    return 0;
}
