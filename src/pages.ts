// Written by scripts/read-pages.ts. Do not edit by hand.
export interface PropertyDocument {
  file: string;
  title: string;
  pages: { page: number; sections: { heading: string; text: string }[] }[];
}

export const DOCUMENTS: PropertyDocument[] = [
  {
    "file": "building_rules_harbor_view.pdf",
    "title": "Harbor View Condominiums: Building Rules",
    "pages": [
      {
        "page": 1,
        "sections": [
          {
            "heading": "Harbor View Condominiums: Building Rules",
            "text": "These rules apply to all owners, tenants and guests at Harbor View Condominiums, 18 Quay Road, Riverton. They are set by the owners association board. Fictional sample document made for demonstration. All names, addresses and figures are invented."
          },
          {
            "heading": "Rule 1: Quiet hours",
            "text": "Quiet hours are 10 p.m. to 7 a.m. on weeknights and 11 p.m. to 9 a.m. on Friday and Saturday nights. Loud music, power tools and parties are not allowed during quiet hours."
          },
          {
            "heading": "Rule 2: Parking",
            "text": "Each unit has one assigned parking space. Guest parking is limited to 48 hours in a row. Cars without a valid permit may be towed at the owner's cost. Boats and trailers may not be parked on site."
          }
        ]
      },
      {
        "page": 2,
        "sections": [
          {
            "heading": "Rule 3: Moving in and out",
            "text": "Moves must be booked with the building manager at least 5 days ahead and take place between 9 a.m. and 5 p.m., Monday to Saturday. A refundable elevator deposit of $250 is paid before the move and returned if nothing is damaged."
          },
          {
            "heading": "Rule 4: Renovations",
            "text": "Owners need written board approval before any renovation that changes walls, floors, plumbing or wiring. Work is allowed from 8 a.m. to 5 p.m. on weekdays only. Hard flooring must be laid over a sound-reducing underlay."
          },
          {
            "heading": "Rule 5: Short-term rentals",
            "text": "Units may not be rented for less than 30 days. Listing a unit on holiday rental websites is not allowed. The first breach brings a fine of $500, and each further breach brings a fine of $1,000."
          }
        ]
      },
      {
        "page": 3,
        "sections": [
          {
            "heading": "Rule 6: Pool and gym",
            "text": "The pool is open from 6 a.m. to 10 p.m. from May to September. Children under 14 must be with an adult. Each unit may bring at most 2 guests to the pool or gym at one time."
          },
          {
            "heading": "Rule 7: Rubbish and recycling",
            "text": "Rubbish goes in the chute in tied bags. Recycling and large boxes go to the bin room on the ground floor. Furniture and appliances need a bulk collection booked with the building manager."
          },
          {
            "heading": "Rule 8: Fees and fines",
            "text": "The monthly association fee is due on the 1st of each month. Fees paid more than 15 days late carry a $50 late charge. Owners may appeal a fine to the board in writing within 30 days."
          }
        ]
      }
    ]
  },
  {
    "file": "lease_agreement_maple_court.pdf",
    "title": "Residential Lease Agreement",
    "pages": [
      {
        "page": 1,
        "sections": [
          {
            "heading": "Residential Lease Agreement",
            "text": "Property: Maple Court Apartments, Unit 4B, 220 Linden Street, Riverton. Landlord: Maple Court Housing LLC. Tenant: the person or people named on the signature page. Fictional sample document made for demonstration. All names, addresses and figures are invented."
          },
          {
            "heading": "Section 1: Term",
            "text": "The lease runs for 12 months, starting on 1 March 2027 and ending on 28 February 2028. The tenant may move in from 9 a.m. on the start date once the first month of rent and the deposit have been paid."
          },
          {
            "heading": "Section 2: Rent",
            "text": "Monthly rent is $1,850, due on the 1st day of each month. Rent is paid through the online tenant portal or by bank transfer. Cash is not accepted. If rent is not received by the end of the 5th day of the month, a late fee of $75 is charged."
          }
        ]
      },
      {
        "page": 2,
        "sections": [
          {
            "heading": "Section 3: Security deposit",
            "text": "The tenant pays a security deposit of $2,775, equal to one and a half months of rent, before moving in. The landlord returns the deposit within 21 days after the tenant moves out, minus the cost of any damage beyond normal wear and tear, with an itemised list of deductions."
          },
          {
            "heading": "Section 4: Pets",
            "text": "One cat or one dog under 25 kg is allowed with written approval. The tenant pays a one-time pet fee of $300, which is not refundable, and monthly pet rent of $35. Dogs must be on a lead in all shared areas."
          },
          {
            "heading": "Section 5: Repairs and maintenance",
            "text": "The tenant reports repairs through the tenant portal. The landlord fixes urgent problems such as no heat, no water or a gas smell within 24 hours, and other repairs within 7 days. The tenant replaces light bulbs and smoke alarm batteries."
          }
        ]
      },
      {
        "page": 3,
        "sections": [
          {
            "heading": "Section 6: Landlord entry",
            "text": "Except in an emergency, the landlord gives at least 48 hours written notice before entering the unit, and enters only between 8 a.m. and 7 p.m. on weekdays."
          },
          {
            "heading": "Section 7: Ending the lease early",
            "text": "The tenant may end the lease early by giving 60 days written notice and paying an early termination fee equal to two months of rent. Subletting is not allowed without the landlord's written consent."
          },
          {
            "heading": "Section 8: Renewal",
            "text": "At least 90 days before the lease ends, the landlord sends a renewal offer. Any rent increase at renewal is capped at 4 percent. If neither side gives notice, the lease continues month to month."
          }
        ]
      }
    ]
  },
  {
    "file": "listing_agreement_brightmoor.pdf",
    "title": "Exclusive Right to Sell Listing Agreement",
    "pages": [
      {
        "page": 1,
        "sections": [
          {
            "heading": "Exclusive Right to Sell Listing Agreement",
            "text": "Brokerage: Brightmoor Home Realty. Seller: the owner of 77 Alder Way, Riverton. This agreement gives the brokerage the sole right to market and sell the property for the period below. Fictional sample document made for demonstration. All names, addresses and figures are invented."
          },
          {
            "heading": "Section 1: Listing period and price",
            "text": "The listing period starts on 10 January 2027 and ends on 10 July 2027. The list price is $485,000. The seller may change the price at any time by written notice to the agent."
          },
          {
            "heading": "Section 2: Commission",
            "text": "The seller pays a total commission of 5 percent of the final sale price. If a buyer's agent is involved, 2.5 percent of the sale price is offered to that agent out of the total. Commission is paid at closing."
          }
        ]
      },
      {
        "page": 2,
        "sections": [
          {
            "heading": "Section 3: Marketing",
            "text": "The brokerage will provide professional photographs, a floor plan and a 3D walkthrough, list the property on the local MLS within 3 business days of signing, and hold at least two open houses in the first month."
          },
          {
            "heading": "Section 4: Showings",
            "text": "Showings are booked through the brokerage scheduling system with at least 2 hours notice to the seller. A lockbox will be placed on the front door. No showings take place after 8 p.m."
          },
          {
            "heading": "Section 5: Earnest money",
            "text": "Any earnest money deposit from a buyer is held in the brokerage trust account and is not released without written instructions signed by both buyer and seller, or a court order."
          }
        ]
      },
      {
        "page": 3,
        "sections": [
          {
            "heading": "Section 6: Cancelling the agreement",
            "text": "The seller may cancel this agreement with 14 days written notice. If the seller cancels within the first 60 days, the seller repays documented marketing costs of up to $1,200."
          },
          {
            "heading": "Section 7: Protection period",
            "text": "If, within 90 days after this agreement ends, the property is sold to a buyer who was introduced during the listing period, the seller still owes the commission."
          }
        ]
      }
    ]
  },
  {
    "file": "seller_disclosure_14_birch_lane.pdf",
    "title": "Seller Property Disclosure Statement",
    "pages": [
      {
        "page": 1,
        "sections": [
          {
            "heading": "Seller Property Disclosure Statement",
            "text": "Property: 14 Birch Lane, Riverton. Seller: J. and M. Okafor. Year built: 1998. This statement describes what the seller knows about the condition of the property. It is not a warranty and does not replace a professional inspection. Fictional sample document made for demonstration. All names, addresses and figures are invented."
          },
          {
            "heading": "Part A: Roof",
            "text": "The roof was fully replaced in 2019 with asphalt shingles. A small leak above the back bedroom was repaired in 2021 and there have been no leaks since. The seller holds a transferable roof warranty that runs until 2039."
          }
        ]
      },
      {
        "page": 2,
        "sections": [
          {
            "heading": "Part B: Water and basement",
            "text": "The basement took on about 5 cm of water during a storm in April 2022. A sump pump was installed in May 2022 and the basement has stayed dry since. The property is not in a mapped flood zone."
          },
          {
            "heading": "Part C: Heating, cooling and water heater",
            "text": "The gas furnace was installed in 2016 and is serviced every autumn. The central air conditioning unit was replaced in 2020. The water heater is 50 gallons and was installed in 2014."
          },
          {
            "heading": "Part D: Structure",
            "text": "The seller knows of no cracks in the foundation. A hairline crack in the garage floor slab has been present since at least 2010 and has not changed in size."
          }
        ]
      },
      {
        "page": 3,
        "sections": [
          {
            "heading": "Part E: Permits and changes",
            "text": "The deck was added in 2017 with a city building permit, which was closed after final inspection. The basement bathroom was added in 2005 by a previous owner, and the seller does not know whether it had a permit."
          },
          {
            "heading": "Part F: Other matters",
            "text": "The home has no homeowners association. There is no known asbestos or lead paint. The radon test in 2022 measured 1.8 pCi/L. The property tax for 2026 was $6,420. The washer, dryer and refrigerator are included in the sale."
          }
        ]
      }
    ]
  },
  {
    "file": "tenant_faq_greenfield_properties.pdf",
    "title": "Greenfield Property Management: Tenant FAQ",
    "pages": [
      {
        "page": 1,
        "sections": [
          {
            "heading": "Greenfield Property Management: Tenant FAQ",
            "text": "Answers to common questions from tenants in buildings managed by Greenfield Property Management. Your own lease always takes priority over this FAQ. Fictional sample document made for demonstration. All names, addresses and figures are invented."
          },
          {
            "heading": "How do I pay rent?",
            "text": "Pay through the Greenfield resident app by bank transfer at no charge, or by card with a 2.9 percent card fee. Autopay can be turned on in the app under Payments. Paper cheques are accepted only at the office."
          },
          {
            "heading": "How do I ask for a repair?",
            "text": "Open the resident app and choose Maintenance, then New request. Add photos if you can. You will get a reply within 1 business day with a visit time."
          }
        ]
      },
      {
        "page": 2,
        "sections": [
          {
            "heading": "What counts as an emergency?",
            "text": "Fire, flooding, a gas smell, no heat in winter, a broken front door lock or no power to the whole unit. For these, call the 24-hour emergency line on 555-0142 straight away. Do not use the app for emergencies."
          },
          {
            "heading": "Do I need renters insurance?",
            "text": "Yes. Every tenant must hold renters insurance with at least $100,000 of liability cover and send proof to the office before moving in, and again at each renewal."
          },
          {
            "heading": "Can I paint or hang pictures?",
            "text": "Small nails for pictures are fine. Painting needs written permission, and walls must be returned to the original colour before you leave, or the cost is taken from your deposit."
          }
        ]
      },
      {
        "page": 3,
        "sections": [
          {
            "heading": "How do I move out?",
            "text": "Give written notice in the app under Move-out at least 30 days before your move-out date. Book a move-out inspection; most tenants book it for their last day. Return all keys and fobs to the office by noon on that day."
          },
          {
            "heading": "When do I get my deposit back?",
            "text": "Greenfield returns the deposit within 14 days after the keys are returned, by bank transfer to the account in your profile, with a list of any deductions and photos."
          },
          {
            "heading": "Can someone stay with me?",
            "text": "Guests may stay up to 14 nights in any 6-month period. Anyone staying longer must apply and be added to the lease."
          }
        ]
      }
    ]
  }
];
