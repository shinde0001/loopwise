struct Delay {
    ferry: String,
    minutes: u32,
}

struct Weather {
    wind: u32,
}

fn delay_text(d: &Delay) -> String {
    format!("{} is {} minutes late", d.ferry, d.minutes)
}

fn weather_text(w: &Weather) -> String {
    format!("Wind {} km/h", w.wind)
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    let today = Weather { wind: 22 };
    println!("Board: {}", delay_text(&late));
    println!("Board: {}", weather_text(&today));
}
