#include <fstream>
#include <iomanip>
#include <iostream>
#include <string>

int main() {
    float mean = 250;
    float spread = 100;
    float weight = 1.98765432f;
    float bias = 6.01234567f;

    std::ofstream out("queue.model");
    out << std::setprecision(9);
    out << "queue-model 1\n";
    out << "scaling " << mean << " " << spread << "\n";
    out << "line " << weight << " " << bias << "\n";
    out.close();

    std::ifstream file("queue.model");
    std::string text;
    while (std::getline(file, text)) {
        std::cout << "| " << text << "\n";
    }

    std::ifstream again("queue.model");
    std::string word;
    int version = 0;
    float m = 0;
    float s = 0;
    float w = 0;
    float b = 0;
    if (!(again >> word >> version >> word >> m >> s >> word >> w >> b)) {
        std::cout << "the file is not complete\n";
        return 1;
    }
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "before " << weight * (310 - mean) / spread + bias << "\n";
    std::cout << "after  " << w * (310 - m) / s + b << "\n";
    return 0;
}
