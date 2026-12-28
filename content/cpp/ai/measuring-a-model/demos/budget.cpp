#include <iostream>
#include <string>
#include <vector>

struct Candidate {
    std::string name;
    std::size_t weights;
    std::size_t working;
};

int main() {
    std::size_t free_bytes = 8000;
    std::vector<Candidate> candidates = {{"ice-small", 92, 28}, {"camera", 10568, 384}, {"middle", 5000, 300}};
    std::cout << "free memory: " << free_bytes << " bytes\n";
    for (const Candidate& c : candidates) {
        std::size_t total = c.weights + c.working;
        std::cout << c.name << ": " << total << " bytes, " << (total <= free_bytes ? "fits" : "too big") << "\n";
    }
    return 0;
}
