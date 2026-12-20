export const VISUALIZATIONS = [
  {
      src: process.env.PUBLIC_URL + '/img/dataviz/img1.png',
      alt: 'Green Energy Production Across Europe',
      title: 'Green Energy Production Across Europe',
      code: `# Map plot code snippet
ggplot(Europe_energy, aes(fill=perc)) +
  labs(fill='% Green Energy')+
  geom_sf() +
  coord_sf(xlim = c(-25,50), ylim = c(35,70), expand = FALSE)+
  scale_fill_viridis(labels=scales::percent) +
  labs(title="% Green Energy in 2020
       across Europe") + my_theme`
  },
  {
      src: process.env.PUBLIC_URL + '/img/dataviz/img2.png',
      alt: 'Stranger Things',
      title: 'Stranger Things',
      code: `# Rug plot code snippet
make_rug_plot <- function(df, word_cols, plot_title){
  ggplot(df, aes(start_time, color=Type))+ 
    geom_rug(length = unit(1, "npc")) +
    scale_color_manual(values=word_cols) +
    stranger_things_theme() +
    facet_grid(rows=vars(episode), cols=vars(season),
      scales="free_x",switch='y',
      labeller = labeller(season = season_labels)) +
    labs(title=plot_title) +
    ylab("Episode") + xlab("") +
    theme(axis.text.x = element_blank(), legend.position = 'none')
}

make_rug_plot(heros_say_what, hero_cols, "Heroes")
make_rug_plot(monsters_say_what, monster_cols, "Monsters")

`
  },
  {
      src: process.env.PUBLIC_URL + '/img/dataviz/img3.png',
      alt: 'Pandemic Lockdown Plot Visualization',
      title: 'Pandemic Lockdown Plot',
      code: `# Ranked plot code snipped
  ggplot(countries_ranked,aes(x=day, y=rank, group = state, color = state, fill = state)) +
    ggbump::geom_bump(aes(smooth = 10), size= 1.5, lineend = "round") +
    ggflags::geom_flag(data = countries_ranked %>% filter(day == min(day)), 
            aes(country = team_2_letters),
            size = 8,
            color = "black") +
    ggflags::geom_flag(data = countries_ranked %>% filter(day == max(day)), 
            aes(country = team_2_letters),
            size = 8,
            color = "black") +
    labs(y="",
       x="March 2020",
       title="Pandemic Lockdown",
       subtitle = "Top ranked europrean countries by total number of flights during March 2020")`
  },
  {
      src: process.env.PUBLIC_URL + '/img/dataviz/img4.gif',
      alt: 'Animated Visualization',
      title: 'Animated Plot',
      code: `# Animated Radar plot code snippet
make_radar_plot <- function(plot_data, year){
  ggradar(plot_data,
          group.point.size = 1,
          font.radar=main_font,
          grid.min = 0,
          grid.mid = 0.5,
          grid.max = 0.80,
          values.radar = c("", "50%", "80%"))+
    labs(title=year,
         subtitle = "Changing energy consumption across G7 countries 2000-2020.",
         caption=paste0("@Rosie_Griffiths | #TidyTuesday Week ",tidy_week," ",tidy_year," | Source: ",tidy_source))+
    my_theme
}
#Make plot for each year
for(year in c(2000:2020)){
  tmp <- make_radar_data(data=tech,select_year = year)
  radar_plot <- make_radar_plot(tmp, year=year)
  ggsave(plot = radar_plot, 
         filename = paste0("Downloads/radar_plot/",year,".png"), 
         width=7.5,height=7.5,
         device = "png")
}
## list file names and read in
imgs <- list.files("Downloads/radar_plot/", full.names = TRUE)
img_list <- lapply(imgs, magick::image_read)

## join the images together
img_joined <- image_join(img_list)

## animate at 2 frames per second
image_animate(img_joined, fps = 1)`
  }
];