#include <iostream>
#include <mutex>
#include <sstream>
#include <string>
#include <thread>
#include <vector>

int total = 0;
int best_gate = 0;
int best_sum = -1;
std::mutex report_lock;

void gate(int number, std::string line) {
    std::istringstream in(line);
    int mine = 0;
    int tickets = 0;
    while (in >> tickets) {
        mine += tickets;
    }
    std::lock_guard<std::mutex> guard(report_lock);
    total += mine;
    if (mine > best_sum || (mine == best_sum && number < best_gate)) {
        best_sum = mine;
        best_gate = number;
    }
}

int main() {
    std::vector<std::string> lines;
    std::string line;
    while (std::getline(std::cin, line) && lines.size() < 10) {
        lines.push_back(line);
    }
    std::vector<std::thread> gates;
    for (std::size_t i = 0; i < lines.size(); i++) {
        gates.push_back(std::thread(gate, static_cast<int>(i) + 1, lines[i]));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::cout << "Total: " << total << "\n";
    std::cout << "Best gate: " << best_gate << " with " << best_sum << "\n";
    return 0;
}
