use std::collections::HashMap;

fn main() {
    let trips = vec![("Ash Bay", "Lena"), ("Old Mill", "Omar"), ("Ash Bay", "Yuki")];
    let mut groups: HashMap<String, Vec<&str>> = HashMap::new();
    for (port, name) in trips {
        groups.entry(String::from(port)).or_default().push(name);
    }
    let mut ports: Vec<&String> = groups.keys().collect();
    ports.sort();
    for port in ports {
        println!("{}: {:?}", port, groups[port]);
    }
}
