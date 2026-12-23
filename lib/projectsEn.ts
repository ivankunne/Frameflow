import type { Project } from '@/lib/data'

type EnglishProject = Pick<Project, 'title' | 'client' | 'description' | 'fullDescription' | 'challenge' | 'location' | 'results' | 'faqs'> & { imageAlt: string }

/** The English side of the projects in lib/data.ts, by slug */
const projectsEn: Record<string, EnglishProject> = {
  'bara-eiendom': {
    title: 'Bara Eiendom',
    client: 'Bara Eiendom',
    description: 'Web design and SEO for the property company behind Kronstadparken in Bergen.',
    fullDescription: 'Bara Eiendom develops, owns and manages commercial property in Bergen, with Kronstadparken at the heart of its portfolio. Frameflow took care of web design and SEO, and built the website in Webflow. It brings available premises, properties, facilities and location together in one place, and lets the pictures do much of the work.',
    challenge: 'The website should help companies looking for premises, and also show life in Kronstadparken to the people who already work there. That is why available premises and Kronstadparken come first, with size, address and a contact person one step away.',
    location: 'Bergen, Norway',
    results: ['New website, designed and built in Webflow', 'SEO included in the delivery', 'Available premises with pictures, size and contact person', 'Custom search across all content on the site', 'Separate pages for properties, facilities and location'],
    faqs: [
      { q: 'Who is Bara Eiendom?', a: 'Bara Eiendom is a property company in Bergen that develops, owns and manages commercial property, with Kronstadparken at the heart of its portfolio.' },
      { q: 'What did Frameflow make for Bara Eiendom?', a: 'Frameflow delivered web design and SEO. The website is built in Webflow, with available premises, properties and facilities, and a custom search across all content on the site.' },
      { q: 'Which platform is the website built on?', a: 'The website is built on Webflow.' },
    ],
    imageAlt: 'The Bara Eiendom website on a computer and a phone, with an office building in Bergen and available premises',
  },
  pawtraits: {
    title: 'Pawtraits',
    client: 'Pawtraits',
    description: 'Website, online store and SEO for the photographer who takes portraits of pets all over the Netherlands.',
    fullDescription: 'Pawtraits photographs pets in pet shops and garden centres all over the Netherlands. Frameflow made the website and online store in Shopify, and took care of SEO. Customers can see where the photographer is going next, and reorder their portrait with the number they got at the photo session.',
    challenge: 'The website takes care of what happens before and after the photo session: showing when and where the next one is, and making it easy to order the picture again afterwards.',
    location: 'The Netherlands',
    results: ['Website and online store in Shopify', 'SEO included in the delivery', 'Ordering by photo number on the product page', 'Portraits as a digital file, on plastic, framed or as loose prints', 'Agenda with calendar, places and directions', 'A page for shops that want to host a photo day'],
    faqs: [
      { q: 'What is Pawtraits?', a: 'Pawtraits takes portraits of pets. They photograph in pet shops and garden centres all over the Netherlands, and sell the pictures as digital files, on plastic, framed or as loose prints.' },
      { q: 'What did Frameflow make for Pawtraits?', a: 'Frameflow made the website and the online store, with an agenda of photo days and ordering by photo number. SEO was part of the job too.' },
      { q: 'Which platform is the online store built on?', a: 'The online store is built on Shopify.' },
      { q: 'Does Frameflow make online stores for other countries too?', a: 'Yes. Frameflow is based in Bergen, Norway, and makes online stores for businesses in Norway and abroad.' },
    ],
    imageAlt: 'The Pawtraits website on a computer and a phone, with animal portraits and a calendar of photo days',
  },
  betlehem: {
    title: 'Betlehem, Bergens Indremisjon',
    client: 'Betlehem, Bergens Indremisjon',
    description: 'Ongoing website maintenance and an SEO clean-up for the Webflow site of Betlehem, Bergens Indremisjon.',
    fullDescription: 'Frameflow took over the ongoing maintenance of the website of Betlehem, Bergens Indremisjon, which is built on Webflow. I keep the calendar, events and content up to date, handle technical changes as they come, and have gone through the SEO groundwork, which had weakened somewhat over time.',
    challenge: 'The website had lost some of its SEO health over time. Metadata, structured data and technical details needed a review for Betlehem to be visible to people looking for community, events and faith content in Bergen.',
    location: 'Bergen, Norway',
    results: ['Full SEO review and metadata clean-up', 'Calendar and events kept up to date', 'Quick follow-up on content changes in Webflow', 'A stable, secure and up-to-date website platform'],
    faqs: [
      { q: 'What does Frameflow do for Betlehem, Bergens Indremisjon?', a: 'Frameflow provides ongoing maintenance of the Betlehem website, which is built on Webflow. This includes content updates, technical changes and SEO improvements.' },
      { q: 'Which platform is the website built on?', a: 'The Betlehem website is built on Webflow. Frameflow offers maintenance and further development for businesses and organisations that already have a Webflow site.' },
      { q: 'What did the SEO work for Betlehem involve?', a: 'Frameflow went through the technical SEO of the website, meaning metadata, structured data and content structure, to strengthen its visibility in search engines.' },
      { q: 'Where is Betlehem, Bergens Indremisjon based?', a: 'Betlehem, Bergens Indremisjon is based in Bergen and is part of Indremisjonsforbundet.' },
    ],
    imageAlt: 'The website of Betlehem, Bergens Indremisjon on a computer and a phone',
  },
  'h-orbit': {
    title: 'h-orbit',
    client: 'h-orbit',
    description: 'A music platform where artists share music, collaborate and find events',
    fullDescription: 'h-orbit is a music platform for emerging artists. I built an intuitive app where musicians can share their music, find other artists to work with, and discover events and opportunities in music, all in one place.',
    challenge: 'Young musicians had no single place to share their music, find collaborators and discover relevant events. They had to use several platforms (SoundCloud, Instagram, email) and often missed opportunities.',
    location: 'Amsterdam, the Netherlands',
    results: ['Artist profiles with their own music', 'Search for artists by place and genre', 'Events, radio and podcasts in one place', 'A visual identity of its own, on phone and computer'],
    faqs: [
      { q: 'What is h-orbit?', a: 'h-orbit is a music platform for artists, built by Frameflow. Musicians can share their music, find people to work with and discover events, all in one place.' },
      { q: 'Which services did Frameflow deliver to h-orbit?', a: 'Frameflow took care of app development and branding for h-orbit, from idea to launched platform.' },
      { q: 'What can you do on h-orbit?', a: 'Artists can create a profile and share their music. Listeners can find artists by place and genre, listen to radio and podcasts and see upcoming events.' },
      { q: 'Where is h-orbit based?', a: 'h-orbit is based in Amsterdam, the Netherlands. Frameflow is based in Bergen, and is just as happy to work with clients elsewhere in Norway and abroad.' },
    ],
    imageAlt: 'h-orbit on a computer and a phone, showing the front page and the login',
  },
  sportsbytte: {
    title: 'Sportsbytte',
    client: 'Sportsbytte',
    description: 'Web design and branding for a Norwegian platform for buying, selling and swapping used sports gear',
    fullDescription: 'Sportsbytte is a Norwegian platform for buying, selling and swapping used sports gear. It needed a modern website and a strong visual identity that appeals to people who love sports, and makes it easier to find and offer gear.',
    challenge: 'The platform had no professional digital presence that matched the ambitions of a national marketplace. The existing solution was outdated, and potential users did not find their way to the listings.',
    location: 'Norway',
    results: ['A modern website, launched', 'A clear visual identity with brand guidelines'],
    faqs: [
      { q: 'What is Sportsbytte?', a: 'Sportsbytte is a Norwegian platform for buying, selling and swapping used sports gear. Frameflow built a new website and visual identity for the platform.' },
      { q: 'Which services did Frameflow deliver to Sportsbytte?', a: 'Frameflow delivered web design, branding and SEO for Sportsbytte, a complete digital relaunch of the platform.' },
      { q: 'What did Sportsbytte get from the relaunch?', a: 'Sportsbytte got a modern website and a clear visual identity with brand guidelines.' },
      { q: 'Where is Sportsbytte based?', a: 'Sportsbytte operates in Norway. Frameflow is based in Bergen and works with clients all over the country.' },
    ],
    imageAlt: 'Sportsbytte on a computer and a phone, with an overview of the sports clubs on the marketplace',
  },
}

export function localizeProject(project: Project, locale: string): Project {
  const en = locale === 'en' ? projectsEn[project.slug] : undefined
  if (!en) return project
  const { imageAlt, ...texts } = en
  return { ...project, ...texts, image: project.image && { ...project.image, alt: imageAlt } }
}
