#include <iostream>
#include <string>

struct Group {
    std::string name;
    int guests = 0;
};

Group readLine(const std::string& line) {
    Group g;
    std::size_t end = line.find(';');
    g.name = line.substr(0, end);
    g.guests = std::stoi(line.substr(end + 1));
    return g;
}

int main() {
    Group first = readLine("Mia Berg;4");
    Group second = readLine("Bo Li;2");
    std::cout << first.name << " and " << second.name << ": ";
    std::cout << first.guests + second.guests << " guests\n";
    return 0;
}
